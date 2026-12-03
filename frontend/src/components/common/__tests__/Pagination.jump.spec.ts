import { afterEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import Pagination from '../Pagination.vue'

vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (key: string) => key }) }))
enableAutoUnmount(afterEach)

function mountPagination() {
  return mount(Pagination, {
    props: { total: 200, page: 1, pageSize: 20, showJump: true, showPageSizeSelector: false },
    global: { stubs: { Icon: true } }
  })
}

describe('pagination jump input', () => {
  it.each(['click', 'enter'])('jumps to the entered numeric page using %s', async (action) => {
    const wrapper = mountPagination()
    const input = wrapper.get('input[type="number"]')
    await input.setValue('3')
    if (action === 'click') await wrapper.get('input[type="number"] + button').trigger('click')
    else await input.trigger('keyup', { key: 'Enter' })
    expect(wrapper.emitted('update:page')).toEqual([[3]])
    expect((input.element as HTMLInputElement).value).toBe('')
  })

  it('clamps an entered page to the last page', async () => {
    const wrapper = mountPagination()
    await wrapper.get('input').setValue('99')
    await wrapper.get('input[type="number"] + button').trigger('click')
    expect(wrapper.emitted('update:page')).toEqual([[10]])
  })

  it('ignores an empty jump input', async () => {
    const wrapper = mountPagination()
    await wrapper.get('input[type="number"] + button').trigger('click')
    expect(wrapper.emitted('update:page')).toBeUndefined()
  })
})

describe('embedded console pagination', () => {
  it('shows one page and disables navigation for an empty compact table', () => {
    const wrapper = mount(Pagination, {
      props: { total: 0, page: 1, pageSize: 20, compact: true, showPageSizeSelector: false, showJump: true }
    })
    expect(wrapper.get('[data-pagination-position]').text()).toBe('1 / 1')
    expect(wrapper.findAll('button').every(button => button.element.disabled)).toBe(true)
    expect(wrapper.find('input').exists()).toBe(false)
  })

  it('honours the offered page sizes, including a caller-specific option', async () => {
    const wrapper = mount(Pagination, {
      props: { total: 280, page: 2, pageSize: 20, pageSizeOptions: [37, 20, 37], compact: true },
      global: { stubs: { Select: true } }
    })
    const selector = wrapper.getComponent({ name: 'Select' })
    expect(selector.props('options')).toEqual([{ value: 20, label: '20' }, { value: 37, label: '37' }])
    selector.vm.$emit('update:modelValue', '37')
    expect(wrapper.emitted('update:pageSize')).toEqual([[37]])
    expect(localStorage.getItem('table-page-size')).toBe('37')
    localStorage.removeItem('table-page-size')
  })
})
