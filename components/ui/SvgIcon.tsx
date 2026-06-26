// /components/ui/SvgIcon.tsx
// All 14 SVG icons as inline React components
// Each icon has aria-hidden="true" by default for decorative use

interface SvgIconProps {
  name: string
  size?: number
  className?: string
  ariaLabel?: string
}

const icons: Record<string, React.ReactElement> = {
  'chevron-down': (
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  ),
  'chevron-up': (
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
  ),
  'chevron-up-solid': (
    <path fillRule="evenodd" d="M11.47 7.72a.75.75 0 011.06 0l7.5 7.5a.75.75 0 11-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 01-1.06-1.06l7.5-7.5z" clipRule="evenodd" />
  ),
  'chevron-left': (
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  ),
  'chevron-right': (
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  ),
  'cog-8-tooth': (
    <><path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.204-.107-.397.165-.71.505-.78.929l-.15.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.526-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></>
  ),
  'chart-pie': (
    <><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" /><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" /></>
  ),
  'cube-16-solid': (
    <path fillRule="evenodd" d="M11.622 1.602a.75.75 0 01.756 0l2.25 1.313a.75.75 0 01.378.651v2.868a.75.75 0 01-.378.651l-2.25 1.313a.75.75 0 01-.756 0l-2.25-1.313a.75.75 0 01-.378-.651V3.566a.75.75 0 01.378-.651l2.25-1.313zM12 3.09L10.5 3.964v1.57L12 6.41l1.5-.874v-1.57L12 3.089zM5.672 7.852a.75.75 0 01.756 0l2.25 1.313a.75.75 0 01.378.651v2.868a.75.75 0 01-.378.651l-2.25 1.313a.75.75 0 01-.756 0l-2.25-1.313a.75.75 0 01-.378-.651V9.816a.75.75 0 01.378-.651l2.25-1.313zM6.05 9.34l-1.5.874v1.57l1.5.875 1.5-.874v-1.57L6.05 9.34zm11.65-.874a.75.75 0 01.378.651v2.868a.75.75 0 01-.378.651l-2.25 1.313a.75.75 0 01-.756 0l-2.25-1.313a.75.75 0 01-.378-.651V9.816a.75.75 0 01.378-.651l2.25-1.313a.75.75 0 01.756 0l2.25 1.313zm-1.872 1.525l-1.5-.874-1.5.874v1.57l1.5.875 1.5-.874v-1.57zM5.672 14.352a.75.75 0 01.756 0l2.25 1.313a.75.75 0 01.378.651v2.868a.75.75 0 01-.378.651l-2.25 1.313a.75.75 0 01-.756 0l-2.25-1.313a.75.75 0 01-.378-.651v-2.868a.75.75 0 01.378-.651l2.25-1.313zM6.05 15.84l-1.5.874v1.57l1.5.875 1.5-.874v-1.57l-1.5-.875zm11.65-.874a.75.75 0 01.378.651v2.868a.75.75 0 01-.378.651l-2.25 1.313a.75.75 0 01-.756 0l-2.25-1.313a.75.75 0 01-.378-.651v-2.868a.75.75 0 01.378-.651l2.25-1.313a.75.75 0 01.756 0l2.25 1.313zm-1.872 1.525l-1.5-.874-1.5.874v1.57l1.5.875 1.5-.874v-1.57z" clipRule="evenodd" />
  ),
  'arrow-path': (
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
  ),
  'arrow-trending-up': (
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
  ),
  'search': (
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  ),
  'link-solid': (
    <path fillRule="evenodd" d="M19.902 4.098a3.75 3.75 0 00-5.304 0l-4.5 4.5a3.75 3.75 0 001.035 6.037.75.75 0 01-.646 1.353 5.25 5.25 0 01-1.449-8.45l4.5-4.5a5.25 5.25 0 117.424 7.424l-1.757 1.757a.75.75 0 11-1.06-1.06l1.757-1.757a3.75 3.75 0 000-5.304zm-7.389 4.267a.75.75 0 011-.353 5.25 5.25 0 011.449 8.45l-4.5 4.5a5.25 5.25 0 11-7.424-7.424l1.757-1.757a.75.75 0 111.06 1.06l-1.757 1.757a3.75 3.75 0 105.304 5.304l4.5-4.5a3.75 3.75 0 00-1.035-6.037.75.75 0 01-.353-1z" clipRule="evenodd" />
  ),
  'link': (
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
  ),
  'x-mark': (
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  ),
}

// Icons that use fill instead of stroke
const fillIcons = new Set(['chevron-up-solid', 'cube-16-solid', 'link-solid'])

export default function SvgIcon({ name, size = 24, className = '', ariaLabel }: SvgIconProps) {
  const iconPath = icons[name]
  if (!iconPath) return null

  const isFill = fillIcons.has(name)

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={isFill ? 'currentColor' : 'none'}
      stroke={isFill ? 'none' : 'currentColor'}
      strokeWidth={isFill ? undefined : 1.5}
      className={className}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
    >
      {iconPath}
    </svg>
  )
}
