import { HStack, Image, Link, Script, Spacer, Text, VStack, Widget } from "scripting"
import { loadDB } from "./lib/store"
import { fmtDue, kindIcon } from "./lib/reminders"
import { widgetItems, widgetDateLabel } from "./lib/widget-items"
import type { WidgetItem } from "./lib/widget-items"

function Row({ item, small }: { item: WidgetItem; small: boolean }) {
  const detail = widgetDateLabel(item) ?? fmtDue(item.dueAt, item.endAt, !!(item.allDay || item.dateOnly))
  if (small) {
    return (
      <VStack alignment="leading" spacing={2} frame={{ maxWidth: Infinity, alignment: "leading" }}>
        <Text font={12} fontWeight="medium" lineLimit={1} frame={{ maxWidth: Infinity, alignment: "leading" }}>{item.title}</Text>
        <HStack spacing={4}>
          <Image systemName={kindIcon(item.kind)} font={9} foregroundStyle="systemTeal" frame={{ width: 12 }} />
          <Text font={10} lineLimit={1} foregroundStyle="secondaryLabel">{detail}</Text>
        </HStack>
      </VStack>
    )
  }
  return (
    <HStack spacing={5}>
      <Image systemName={kindIcon(item.kind)} font={10} foregroundStyle="systemTeal" frame={{ width: 13 }} />
      <Text font={12} lineLimit={1} frame={{ maxWidth: Infinity, alignment: "leading" }}>{item.title}</Text>
      <Text font={10} lineLimit={1} layoutPriority={1} fontWeight="regular" foregroundStyle="secondaryLabel">{detail}</Text>
    </HStack>
  )
}

function WidgetView() {
  let items: WidgetItem[]
  try {
    const db = loadDB()
    const deleting = new Set(db.pendingDeletions?.map(entry => entry.id))
    items = db.items.filter(item => !deleting.has(item.id))
  } catch { return <VStack alignment="leading" padding={12} spacing={8}><Text font="headline">记得</Text><Text font="caption">暂时无法读取记录</Text><Text font="caption2">请打开「记得」查看</Text></VStack> }
  const pending = widgetItems(items)
  const small = Widget.family === "systemSmall"
  const limit = small ? 3 : Widget.family === "systemLarge" ? 10 : 5
  const list = pending.slice(0, limit)
  return (
    <VStack alignment="leading" spacing={small ? 7 : 5} padding={{ horizontal: 10, vertical: 8 }} frame={{ maxWidth: Infinity, maxHeight: Infinity, alignment: "topLeading" }}>
      <HStack spacing={5}>
        <Image systemName="note.text" font={14} foregroundStyle="systemTeal" />
        <Text font={14} fontWeight="semibold" foregroundStyle="secondaryLabel">记得 {pending.length}</Text>
        <Spacer minLength={0} />
        {/* 快捷方式按钮真机仍不执行，恢复已验证可用的链接方案。 */}
        <Link url="x-fantastical3://show?date=today" accessibilityLabel="打开 Fantastical">
          <Image systemName="calendar" font={14} foregroundStyle="systemTeal" frame={{ width: 22, height: 22 }} />
        </Link>
      </HStack>
      {list.length ? list.map(item => <Row key={item.id} item={item} small={small} />) : (
        <VStack alignment="leading" spacing={5}>
          <Text font={12} foregroundStyle="secondaryLabel">{items.length ? "暂无日程或有日期的待办" : "暂无记录"}</Text>
          <Text font={10} foregroundStyle="secondaryLabel">{items.length ? "打开「记得」查看全部记录" : "分享文字或截图给「记得」"}</Text>
        </VStack>
      )}
      <Spacer minLength={0} />
    </VStack>
  )
}

// WidgetKit 决定实际刷新时机；定期申请刷新以重新计算当前时间边界。
try {
  Widget.present(<WidgetView />, { policy: "after", date: new Date(Date.now() + 5 * 60000) })
} finally {
  Script.exit()
}
