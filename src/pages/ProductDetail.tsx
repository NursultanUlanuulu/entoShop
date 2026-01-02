import Layout from '@/components/layout/Layout'
import { useCart } from '@/context/CartContext'
import { categories, formatPrice, getProductById } from '@/data/products'
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'

const ProductDetail = () => {
	const { id } = useParams<{ id: string }>()
	const { addToCart } = useCart()
	const [quantity, setQuantity] = useState(1)

	const product = id ? getProductById(id) : undefined

	if (!product) {
		return (
			<Layout>
				<div className='container mx-auto px-4 py-16 text-center'>
					<h1 className='font-heading text-2xl font-bold text-foreground mb-4'>
						Товар не найден
					</h1>
					<Link
						to='/catalog'
						className='inline-flex items-center gap-2 text-primary font-body'
					>
						<ArrowLeft className='w-4 h-4' />
						Вернуться в каталог
					</Link>
				</div>
			</Layout>
		)
	}

	const category = categories.find(c => c.id === product.category)

	const handleAddToCart = () => {
		for (let i = 0; i < quantity; i++) {
			addToCart(product)
		}
		toast.success('Добавлено в корзину', {
			description: `${product.name} x ${quantity}`,
		})
	}

	return (
		<Layout>
			<div className='container mx-auto px-4 py-8 md:py-12'>
				{/* Breadcrumb */}
				<nav className='mb-8'>
					<ol className='flex items-center gap-2 font-body text-sm text-muted-foreground'>
						<li>
							<Link to='/' className='hover:text-primary transition-colors'>
								Главная
							</Link>
						</li>
						<li>/</li>
						<li>
							<Link
								to='/catalog'
								className='hover:text-primary transition-colors'
							>
								Каталог
							</Link>
						</li>
						<li>/</li>
						<li className='text-foreground'>{product.name}</li>
					</ol>
				</nav>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12'>
					{/* Image */}
					<div className='animate-fade-in'>
						<div className='aspect-[3/4] rounded-lg overflow-hidden bg-secondary shadow-card'>
							<img
								src={product.image}
								alt={product.name}
								className='w-full h-full object-cover'
							/>
						</div>
					</div>

					{/* Details */}
					<div className='animate-slide-up'>
						{category && (
							<span className='inline-block px-3 py-1 bg-secondary text-secondary-foreground rounded-full font-body text-sm mb-4'>
								{category.name}
							</span>
						)}

						<h1 className='font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4'>
							{product.name}
						</h1>

						<p className='font-heading text-3xl md:text-4xl font-bold text-primary mb-6'>
							{formatPrice(product.price)}
						</p>

						<p className='font-body text-muted-foreground leading-relaxed mb-8'>
							{product.fullDescription}
						</p>

						{/* Quantity */}
						<div className='flex items-center gap-4 mb-6'>
							<span className='font-body text-foreground'>Количество:</span>
							<div className='flex items-center gap-2'>
								<button
									onClick={() => setQuantity(Math.max(1, quantity - 1))}
									className='w-10 h-10 flex items-center justify-center bg-secondary rounded-md hover:bg-secondary/80 transition-colors'
								>
									<Minus className='w-4 h-4' />
								</button>
								<span className='w-12 text-center font-body font-semibold text-foreground'>
									{quantity}
								</span>
								<button
									onClick={() => setQuantity(quantity + 1)}
									className='w-10 h-10 flex items-center justify-center bg-secondary rounded-md hover:bg-secondary/80 transition-colors'
								>
									<Plus className='w-4 h-4' />
								</button>
							</div>
						</div>

						{/* Add to Cart */}
						<button
							onClick={handleAddToCart}
							className='w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold text-lg rounded-md hover:bg-primary/90 transition-colors'
						>
							<ShoppingBag className='w-5 h-5' />
							Добавить в корзину
						</button>

						{/* Info */}
						<div className='mt-8 pt-8 border-t border-border'>
							<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
								<div className='flex items-start gap-3'>
									<span className='text-2xl'>✨</span>
									<div>
										<h4 className='font-heading font-semibold text-foreground'>
											Ручная работа
										</h4>
										<p className='font-body text-sm text-muted-foreground'>
											Уникальное изделие
										</p>
									</div>
								</div>
								<div className='flex items-start gap-3'>
									<span className='text-2xl'>📦</span>
									<div>
										<h4 className='font-heading font-semibold text-foreground'>
											Доставка
										</h4>
										<p className='font-body text-sm text-muted-foreground'>
											По всему Кыргызстану
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</Layout>
	)
}

export default ProductDetail
