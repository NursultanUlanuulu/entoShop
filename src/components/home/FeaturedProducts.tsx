import { products } from '@/data/products'
import ProductCard from '@/product/ProductCard'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const FeaturedProducts = () => {
	const featuredProducts = products.slice(0, 4)

	return (
		<section className='py-16 md:py-24'>
			<div className='container mx-auto px-4'>
				<div className='flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12'>
					<div>
						<h2 className='font-heading text-3xl md:text-4xl font-bold text-foreground mb-4'>
							Популярные товары
						</h2>
						<p className='font-body text-muted-foreground max-w-lg'>
							Наши бестселлеры, которые покорили сердца покупателей
						</p>
					</div>
					<Link
						to='/catalog'
						className='inline-flex items-center gap-2 font-body text-primary font-medium hover:gap-3 transition-all'
					>
						Все товары
						<ArrowRight className='w-4 h-4' />
					</Link>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
					{featuredProducts.map((product, index) => (
						<div
							key={product.id}
							className='animate-slide-up'
							style={{ animationDelay: `${index * 100}ms` }}
						>
							<ProductCard product={product} />
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

export default FeaturedProducts
