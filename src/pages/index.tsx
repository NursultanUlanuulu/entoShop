// import HeroSection from '@/components/home/HeroSection'
import CategorySection from '@/components/home/CategorySection'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import HeroSection from '@/components/home/HeroSection'
import Layout from '@/components/layout/Layout'

const Index = () => {
	return (
		<Layout>
			<HeroSection />
			<CategorySection />
			<FeaturedProducts />

			{/* Trust Section */}
			<section className='py-16 md:py-24 bg-secondary/30'>
				<div className='container mx-auto px-4'>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-8 text-center'>
						<div className='animate-slide-up' style={{ animationDelay: '0ms' }}>
							<div className='text-4xl mb-4'>🎨</div>
							<h3 className='font-heading text-xl font-semibold text-foreground mb-2'>
								Ручная работа
							</h3>
							<p className='font-body text-muted-foreground'>
								Каждое изделие создано мастерами с любовью к традициям
							</p>
						</div>

						<div
							className='animate-slide-up'
							style={{ animationDelay: '100ms' }}
						>
							<div className='text-4xl mb-4'>🌟</div>
							<h3 className='font-heading text-xl font-semibold text-foreground mb-2'>
								Премиум качество
							</h3>
							<p className='font-body text-muted-foreground'>
								Используем только натуральные и качественные материалы
							</p>
						</div>

						<div
							className='animate-slide-up'
							style={{ animationDelay: '200ms' }}
						>
							<div className='text-4xl mb-4'>📦</div>
							<h3 className='font-heading text-xl font-semibold text-foreground mb-2'>
								Доставка по КР
							</h3>
							<p className='font-body text-muted-foreground'>
								Быстрая и бережная доставка по всему Кыргызстану
							</p>
						</div>
					</div>
				</div>
			</section>
		</Layout>
	)
}

export default Index
