import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import GroupBadge from '../GroupBadge.vue'

vi.mock('@/stores/app', () => ({ useAppStore: () => ({ cachedPublicSettings: null }) }))
vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (key: string) => key }) }))

describe('GroupBadge name display', () => {
  it.each([
    ['普通', '普通'],
    ['abcdefghij', 'abcdefghij'],
    ['abcdefghijk', 'abcdefghij…'],
    ['一二三四五六七八九十甲', '一二三四五六七八九十…'],
    ['123456789🙂甲', '123456789🙂…'],
    ['123456789e\u0301', '123456789e…'],
  ])('shortens %s by Unicode code point and keeps the full title', (name, expected) => {
    const wrapper = mount(GroupBadge, { props: { name } })
    const label = wrapper.get('span[title]')
    expect(label.text()).toBe(expected)
    expect(label.attributes('title')).toBe(name)
    expect(label.classes()).toContain('max-w-[10ch]')
  })

  it('shows the full name when wrapping is requested', () => {
    const name = 'A group with a long name'
    const wrapper = mount(GroupBadge, { props: { name, truncate: false } })
    const label = wrapper.get('span[title]')
    expect(label.text()).toBe(name)
    expect(label.classes()).toContain('whitespace-normal')
  })
})
