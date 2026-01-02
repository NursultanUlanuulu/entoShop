import { categories } from '@/data/products'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const CategorySection = () => {
	const categoryIcons: Record<string, string> = {
		women: '👗',
		men: '🧥',
		headwear: '🎩',
		accessories: '✨',
	}

	return (
		<section className='py-16 md:py-24 bg-secondary/30'>
			<div className='container mx-auto px-4'>
				<div className='text-center mb-12'>
					<h2 className='font-heading text-3xl md:text-4xl font-bold text-foreground mb-4'>
						Категории товаров
					</h2>
					<p className='font-body text-muted-foreground max-w-2xl mx-auto'>
						Выберите категорию, чтобы найти идеальный национальный наряд
					</p>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
					{categories.map((category, index) => (
						<Link
							key={category.id}
							to={`/catalog?category=${category.id}`}
							className='group p-6 bg-card rounded-lg shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-slide-up'
							style={{ animationDelay: `${index * 100}ms` }}
						>
							<div className='text-4xl mb-4'>{categoryIcons[category.id]}</div>
							<h3 className='font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors'>
								{category.name}
							</h3>
							<p className='font-body text-sm text-muted-foreground mb-4'>
								{category.description}
							</p>
							<span className='inline-flex items-center gap-2 font-body text-sm text-primary font-medium group-hover:gap-3 transition-all'>
								Перейти
								<ArrowRight className='w-4 h-4' />
							</span>
						</Link>
					))}
				</div>
			</div>
		</section>
	)
}

export default CategorySection
