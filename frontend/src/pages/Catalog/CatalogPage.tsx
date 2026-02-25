// src/pages/Catalog/CatalogPage.tsx
import { useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAppDispatch } from '@/app/hooks'
import { clearBreadcrumbs, setBreadcrumbs } from '@/features/catalogSlice'

import PageContainer from '@/components/ui/PageContainer'
import CategoriesMenu from '@/components/common/CategoriesMenu'
import Contact from '@/components/common/Contact'
import Breadcrumbs from '@/pages/Catalog/components/Breadcrumbs'
import ScrollReveal from '@/components/animations/ScrollReveal'
import StaggerContainer from '@/components/animations/StaggerContainer'
import StaggerItem from '@/components/animations/StaggerItem'

import sampleImg from '@/assets/catalog/sample_machine.png'
import { PopularProduct } from './components/PopularProduct'

import { CATEGORIES, type Category } from '@/data/mockData'

const CatalogPage = () => {
  const data = CATEGORIES

  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const location = useLocation()

  const currentCategory = useMemo(() => {
    if (!data.length) return null
    const pathSegments = location.pathname
      .replace(/^\/catalog/, '')
      .split('/')
      .filter(Boolean)
      .filter((seg) => seg !== 'products')

    const currentSlug = pathSegments[pathSegments.length - 1] ?? null
    return currentSlug ? data.find((i) => i.slug === currentSlug) ?? null : null
  }, [location.pathname, data])

  useEffect(() => {
    if (!data.length) return

    if (!currentCategory) {
      dispatch(clearBreadcrumbs())
      return
    }

    const breadcrumbsList = [{ name: 'Каталог', path: '/catalog' }]

    const stack: Category[] = []
    let temp: Category | undefined | null = currentCategory

    while (temp) {
      stack.push(temp)
      const parent = data.find((i) => Number(i.id) === Number(temp?.parentId)) || null
      temp = parent
    }

    stack.reverse().forEach((cat) => {
      breadcrumbsList.push({
        name: cat.name,
        path: `/catalog/${cat.slug}/products/${cat.id}`,
      })
    })

    dispatch(setBreadcrumbs(breadcrumbsList))
  }, [currentCategory, data, dispatch])

  const visibleCategories = useMemo(() => {
    if (!data.length) return []
    return currentCategory
      ? data.filter((item) => item.parentId === currentCategory.id)
      : data.filter((item) => item.parentId === null)
  }, [data, currentCategory])

  if (!data.length) return null

  return (
    <PageContainer>
      <div className="mt-12 px-4 md:px-6 lg:px-0">
        <ScrollReveal>
          <h1 className="font-oswald text-3xl md:text-4xl font-bold uppercase mb-10">
            {currentCategory ? currentCategory.name : 'Каталог товаров'}
          </h1>
        </ScrollReveal>

        <div className="my-4 text-sm text-gray-500">
          <Breadcrumbs />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          <aside className="hidden lg:block">
            <CategoriesMenu />
          </aside>

          <main className="ml-0 lg:ml-5">
            <StaggerContainer key={location.pathname} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {visibleCategories.map((item) => (
                <StaggerItem key={item.id}>
                  <div
                    onClick={() => {
                      navigate(`/catalog/${item.slug}/products/${item.id}`)
                    }}
                    className="bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 rounded-lg cursor-pointer flex flex-col items-center group"
                  >
                    <div className="w-full h-[130px] flex items-center justify-center">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        loading="lazy"
                        width="130"
                        height="130"
                        className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105"
                      />
                    </div>

                    <p className="mt-4 font-semibold text-center text-gray-800 line-clamp-2">
                      {item.name}
                    </p>
                  </div>
                </StaggerItem>
              ))}
              {visibleCategories.length === 0 && (
                <div className="col-span-full text-center py-10 text-gray-500">
                  В этой категории пока нет подкатегорий.
                </div>
              )}
            </StaggerContainer>
          </main>
        </div>

        <PopularProduct />

        <ScrollReveal>
          <section className="mb-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="px-2 md:px-0 order-2 md:order-1">
                <h3 className="font-oswald text-4xl sm:text-5xl font-bold uppercase mb-8 ml-4">
                  ОСТАВЬТЕ ЗАЯВКУ
                </h3>
                <Contact />
              </div>
              <div className="flex justify-center md:justify-end px-2 md:px-0 order-1 md:order-2">
                <img
                  src={sampleImg}
                  alt="Лазерный станок - пример"
                  loading="lazy"
                  width="500"
                  height="400"
                  className="max-w-full w-72 sm:w-full object-contain"
                />
              </div>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </PageContainer>
  )
}

export default CatalogPage