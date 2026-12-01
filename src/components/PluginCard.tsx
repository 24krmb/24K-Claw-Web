import type { Plugin } from '../types'
import { STATUS, TONE_ICON_BG } from '../lib/tones'

interface PluginCardProps {
  plugin: Plugin
  /** 当前启用状态（由页面统一管理，表格/卡片视图共用） */
  enabled: boolean
  /** 启停切换回调 */
  onToggle: (id: string) => void
}

/** 插件卡片：图标块 + 名称 + 分类/版本/状态小标签 + 启停开关（右上角） + 描述 */
export default function PluginCard({ plugin, enabled, onToggle }: PluginCardProps) {
  return (
    <div className="flex flex-col rounded-xl border bg-card shadow-sm transition-shadow duration-200 hover:shadow-lg p-5">
      {/* 图标块 + 名称 + 元信息标签 + 启停开关（右上角） */}
      <div className="flex items-start gap-3">
        <div
          className={`flex w-10 shrink-0 items-center justify-center self-stretch rounded-lg text-base text-white ${TONE_ICON_BG[plugin.tone]}`}
        >
          <i className={plugin.icon} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-medium text-foreground">{plugin.name}</h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] text-content-tertiary">
              {plugin.category}
            </span>
            <span className="text-[11px] text-content-quaternary">{plugin.version}</span>
            {enabled ? (
              <span className={`rounded px-1.5 py-0.5 text-[11px] ${STATUS.success}`}>已加载</span>
            ) : (
              <span className="text-[11px] text-content-quaternary">已停用</span>
            )}
          </div>
        </div>
        {/* 启停开关：卡片右上角 */}
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label={`${plugin.name} 启停开关`}
          onClick={() => onToggle(plugin.id)}
          className={`relative self-center inline-flex h-[18px] w-8 shrink-0 cursor-pointer items-center rounded-full px-0.5 outline-none transition-colors duration-150 after:absolute after:-inset-1.5 after:content-[''] ${
            enabled ? 'bg-success' : 'bg-muted-foreground/30'
          }`}
        >
          <span
            className={`inline-block size-3.5 rounded-full bg-white shadow transition-transform duration-150 ${
              enabled ? 'translate-x-full' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* 描述 */}
      <p className="mt-3 text-sm leading-relaxed text-content-secondary">{plugin.description}</p>
    </div>
  )
}
