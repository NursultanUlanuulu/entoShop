import Layout from '@/components/layout/Layout'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
// import ProductCard from '@/components/product/ProductCard';
import { categories, products } from '@/data/products'
import ProductCard from '@/product/ProductCard'

const Catalog = () => {
	const [searchParams, setSearchParams] = useSearchParams()
	const activeCategory = searchParams.get('category') || 'all'

	const filteredProducts = useMemo(() => {
		if (activeCategory === 'all') return products
		return products.filter(product => product.category === activeCategory)
	}, [activeCategory])

	const handleCategoryChange = (categoryId: string) => {
		if (categoryId === 'all') {
			searchParams.delete('category')
		} else {
			searchParams.set('category', categoryId)
		}
		setSearchParams(searchParams)
	}

	return (
		<Layout>
			<div className='py-8 md:py-12'>
				<div className='container mx-auto px-4'>
					{/* Header */}
					<div className='text-center mb-8 md:mb-12'>
						<h1 className='font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4'>
							Каталог товаров
						</h1>
						<p className='font-body text-muted-foreground max-w-2xl mx-auto'>
							Исследуйте нашу коллекцию аутентичной кыргызской национальной
							одежды
						</p>
					</div>

					{/* Category Filter */}
					<div className='flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12'>
						<button
							onClick={() => handleCategoryChange('all')}
							className={`px-4 py-2 rounded-full font-body text-sm transition-colors ${
								activeCategory === 'all'
									? 'bg-primary text-primary-foreground'
									: 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
							}`}
						>
							Все товары
						</button>
						{categories.map(category => (
							<button
								key={category.id}
								onClick={() => handleCategoryChange(category.id)}
								className={`px-4 py-2 rounded-full font-body text-sm transition-colors ${
									activeCategory === category.id
										? 'bg-primary text-primary-foreground'
										: 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
								}`}
							>
								{category.name}
							</button>
						))}
					</div>

					{/* Products Grid */}
					<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
						{filteredProducts.map((product, index) => (
							<div
								key={product.id}
								className='animate-slide-up'
								style={{ animationDelay: `${index * 50}ms` }}
							>
								<ProductCard product={product} />
							</div>
						))}
					</div>

					{filteredProducts.length === 0 && (
						<div className='text-center py-12'>
							<p className='font-body text-muted-foreground'>
								Товары в этой категории пока не добавлены
							</p>
						</div>
					)}
				</div>
			</div>
		</Layout>
	)
}

export default Catalog
