// src/components/common/CategoriesMenu.tsx
import { useEffect, useState, useMemo } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import OpenButton from '@/assets/button1_for_sideBar.svg'
import CloseButton from '@/assets/button2_for_sideBar.svg'

import { CATEGORIES, PRODUCTS, type Category } from '@/data/mockData'

type TreeCategory = Category & {
  children: TreeCategory[]
}

const CategoriesMenu = () => {
  const categories = CATEGORIES

  const { categoryId, productSlug } = useParams<{ categoryId?: string; productSlug?: string }>()
  const location = useLocation()

  // Определяем activeId: из URL-параметра categoryId, или через productSlug → product.categoryId
  const activeId = useMemo(() => {
    // 1. Прямой параметр маршрута (CategoryPage)
    if (categoryId) return Number(categoryId)

    // 2. Если мы на странице товара — ищем categoryId через PRODUCTS
    if (productSlug) {
      const product = PRODUCTS.find(
        (p) => String(p.slug) === String(productSlug) || String(p.id) === String(productSlug)
      )
      if (product) return product.categoryId
    }

    return null
  }, [categoryId, productSlug])

  const isRootCatalog = location.pathname === '/catalog' && !location.search

  const [openCategories, setOpenCategories] = useState<Record<number, boolean>>({})

  // Строим дерево
  const rootCategories = useMemo(() => {
    const map = new Map<number, TreeCategory>()
    categories.forEach(c => map.set(Number(c.id), { ...c, children: [] } as TreeCategory))

    const roots: TreeCategory[] = []
    categories.forEach(c => {
      const node = map.get(Number(c.id))
      if (node) {
        if (c.parentId) {
          const parent = map.get(Number(c.parentId))
          if (parent) {
            parent.children.push(node)
          }
        } else {
          roots.push(node)
        }
      }
    })
    return roots
  }, [categories])

  // Автоматическое раскрытие активной категории при изменении URL
  useEffect(() => {
    if (isRootCatalog) {
      setOpenCategories({})
      return
    }

    if (!activeId || categories.length === 0) return

    const parentsChain = new Set<number>()
    let curr = categories.find(c => Number(c.id) === activeId)

    // Если текущая категория имеет детей — раскрываем её аккордеон
    if (curr) {
      const hasChildren = categories.some(c => Number(c.parentId) === activeId)
      if (hasChildren) {
        parentsChain.add(activeId)
      }
    }

    // Добавляем всех родителей в цепочку раскрытия
    while (curr && curr.parentId) {
      const pid = Number(curr.parentId)
      parentsChain.add(pid)
      curr = categories.find(c => Number(c.id) === pid)
    }

    setOpenCategories(prev => {
      const newState = { ...prev }
      Object.keys(newState).forEach(key => {
        const id = Number(key)
        if (!parentsChain.has(id)) {
          newState[id] = false
        }
      })
      parentsChain.forEach(id => {
        newState[id] = true
      })
      return newState
    })

  }, [activeId, categories, isRootCatalog])

  // Переключение видимости по клику на иконку
  const toggleCategory = (id: number, siblings: TreeCategory[]) => {
    setOpenCategories(prev => {
      const newState = { ...prev }

      siblings.forEach(sibling => {
        const sId = Number(sibling.id)
        if (sId !== id) {
          newState[sId] = false
        }
      })

      newState[id] = !prev[id]
      return newState
    })
  }

  // Генерация ссылок — ВСЕГДА используем path-param формат, совпадающий с CategoryPage route
  const getCategoryLink = (cat: TreeCategory | Category) => {
    return `/catalog/${cat.slug}/products/${cat.id}`
  }

  if (!categories.length) return null

  // Проверяем, является ли категория активной (прямо или через потомка)
  const isCategoryActive = (catId: number): boolean => {
    if (catId === activeId) return true
    // Проверяем, является ли activeId потомком catId
    if (!activeId) return false
    let curr = categories.find(c => Number(c.id) === activeId)
    while (curr && curr.parentId) {
      if (Number(curr.parentId) === catId) return true
      curr = categories.find(c => Number(c.id) === Number(curr!.parentId))
    }
    return false
  }

  return (
    <aside className="w-full bg-white rounded-lg shadow-sm border border-gray-100 p-4">
      <div className="space-y-1">
        {rootCategories.map(cat => {
          const isOpen = openCategories[Number(cat.id)]
          const isActive = isCategoryActive(Number(cat.id))

          return (
            <div key={cat.id}>
              {/* === УРОВЕНЬ 1: КОРНЕВЫЕ КАТЕГОРИИ === */}
              <div className="flex items-center justify-between hover:bg-gray-50 rounded px-2 py-1">
                <Link
                  to={getCategoryLink(cat)}
                  className={`flex-1 font-semibold text-lg transition ${isActive ? 'text-[#F58322]' : 'text-gray-700'}`}
                >
                  {cat.name}
                </Link>

                {cat.children && cat.children.length > 0 && (
                  <button onClick={() => toggleCategory(Number(cat.id), rootCategories)} className="p-1 cursor-pointer">
                    <img src={isOpen ? CloseButton : OpenButton} alt="toggle" />
                  </button>
                )}
              </div>

              {/* === УРОВЕНЬ 2: ПОДКАТЕГОРИИ === */}
              {isOpen && cat.children && (
                <div className="ml-4 pl-2 border-l border-gray-200 mt-1 space-y-1">
                  {cat.children.map(child => {
                    const isChildActive = Number(child.id) === activeId

                    return (
                      <div key={child.id} className="block">
                        <div className="flex items-center justify-between hover:bg-gray-50 rounded px-2 py-1">
                          <Link
                            to={getCategoryLink(child)}
                            className={`flex-1 text-sm transition ${isChildActive ? 'text-[#F58322] font-bold' : 'text-gray-600 hover:text-[#DB741F]'}`}
                          >
                            {child.name}
                          </Link>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}

export default CategoriesMenu