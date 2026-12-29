import { analyze } from "./ai"
import { makeId, normalizeItem } from "./store"
import type { Item, Settings } from "./types"
import { UserError } from './ui-message'

/**
 * 先完成解析和校验；失败时调用方不得保存或撤回系统对象。
 * 返回 1..n 条：第 1 条沿用原条目身份，其余是同一张证件/表格拆出来的新条目。
 */
export async function reparseItems(
  item: Item,
  raw: string,
  settings: Settings,
  parse: typeof analyze = analyze,
  imageBase64?: string
): Promise<Item[]> {
  if (!raw.trim() && !imageBase64) throw new UserError('请先补充原文或原图。')
  const parsed = await parse({ text: raw, imageBase64 }, settings)
  if (parsed.length === 0) throw new UserError('这次没识别出可记录的内容，请核对原文后再试。')

  return parsed.slice(0, 12).map((p, i) => {
    const fields = normalizeItem(p)
    const base: Item =
      i === 0
        ? item
        : {
            ...item,
            id: makeId(),
            sync: undefined,
            syncBaselines: undefined,
            restoreReview: undefined,
            calendarCompletion: undefined,
            pendingContentSync: undefined,
            pendingReminderSync: undefined,
            pendingStateSync: undefined,
            pendingCalendarMoveId: undefined,
            done: false,
            createdAt: Date.now(),
            attachments: [],
          }
    return {
      ...base,
      syncDestination: i === 0 ? base.syncDestination : fields.syncDestination,
      title: fields.title,
      kind: fields.kind,
      dueAt: fields.dueAt,
      dateOnly: fields.dateOnly,
      allDay: fields.allDay,
      endAt: fields.endAt ?? null,
      place: fields.place,
      amount: fields.amount,
      note: fields.note,
      raw,
    }
  })
}

/** 单条版本：多事项时只取第一条（保留给旧调用方） */
export async function reparseItem(
  item: Item,
  raw: string,
  settings: Settings,
  parse: typeof analyze = analyze
): Promise<Item> {
  const list = await reparseItems(item, raw, settings, parse)
  return list[0]
}
