import { defineLoader } from 'vitepress'

//@ts-expect-error
const { themeConfig: { capire }} = global.VITEPRESS_CONFIG.site
const version = capire.versions.node_services || '@sap/cds'

export default defineLoader({
  async load() {
    const props = (await import('./properties.json', {with:{type:'json'}})).default.properties as unknown as NodeSdkProperties[]
    const properties = massageProperties(props)
    return { properties, version }
  }
})

function massageProperties(properties: NodeSdkProperties[]): OurProperties[] {
  return properties.map(({ name, header, type, default:defaultValue, doc }) => {
    const isArrayValue = type?.includes('array') || type?.includes('Array')
    let defaultValueHTML = defaultValue ? `<code class="no-bg">${defaultValue}</code>` : ''
    defaultValueHTML = isArrayValue ? defaultValueHTML.replace(/, ?/g, ',<br>') : defaultValueHTML
    return {
      name,
      nameHTML: name
        .replaceAll(/<(index|key|service|name)>/g, '<i>&lt;$1&gt;</i>') // decorate special <key>, <index>, <service> names
        .replaceAll('.', '.<wbr>'),  // wrap long property names on dots
      type: type?.replaceAll(/<(.*)>/g, ''), // remove generics for display
      typeFull: type,
      description: md2Html(doc),
      defaultValue: isArrayValue ? (defaultValue??'').split(',').map(item => item.trim()) : defaultValue,
      defaultValueHTML,
      header,
      anchor: name.replaceAll('.', '-').replaceAll(/[<>]/g, '').toLowerCase()
    }
  })
}

function md2Html(string:string) {
  return string
    // @ts-ignore
    .replaceAll(/`(.*?)`/g, '<code>$1</code>')
    .replaceAll(/(https?:\/\/.*?)(\s)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>$2')
}

type NodeSdkProperties = {
  name: string,
  header: string,
  type: string,
  default: string,
  doc: string
}

type OurProperties = {
  name: string,
  nameHTML: string,
  header: string,
  type: string,
  description: string,
  defaultValue: string | string[],
  defaultValueHTML: string,
  typeFull: string,
  anchor: string
}

export type { OurProperties }

declare const data: {
  properties: OurProperties[],
  version: string
}
export { data }
