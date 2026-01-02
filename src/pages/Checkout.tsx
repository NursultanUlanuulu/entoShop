import Layout from '@/components/layout/Layout'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/data/products'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

interface FormData {
	name: string
	phone: string
	city: string
	comment: string
}

interface FormErrors {
	name?: string
	phone?: string
	city?: string
}

const Checkout = () => {
	const { items, totalPrice, clearCart } = useCart()
	const navigate = useNavigate()
	const [isSubmitted, setIsSubmitted] = useState(false)
	const [formData, setFormData] = useState<FormData>({
		name: '',
		phone: '',
		city: '',
		comment: '',
	})
	const [errors, setErrors] = useState<FormErrors>({})

	const validateForm = (): boolean => {
		const newErrors: FormErrors = {}

		if (!formData.name.trim()) {
			newErrors.name = 'Введите ваше имя'
		}

		if (!formData.phone.trim()) {
			newErrors.phone = 'Введите номер телефона'
		} else if (!/^[\d\s\+\-\(\)]+$/.test(formData.phone)) {
			newErrors.phone = 'Некорректный формат номера'
		}

		if (!formData.city.trim()) {
			newErrors.city = 'Введите город доставки'
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		if (!validateForm()) {
			toast.error('Пожалуйста, заполните все обязательные поля')
			return
		}

		// Simulate order submission
		setIsSubmitted(true)
		clearCart()
		toast.success('Заказ успешно оформлен!')
	}

	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = e.target
		setFormData(prev => ({ ...prev, [name]: value }))
		if (errors[name as keyof FormErrors]) {
			setErrors(prev => ({ ...prev, [name]: undefined }))
		}
	}

	if (items.length === 0 && !isSubmitted) {
		navigate('/cart')
		return null
	}

	if (isSubmitted) {
		return (
			<Layout>
				<div className='container mx-auto px-4 py-16 md:py-24 text-center'>
					<div className='max-w-md mx-auto animate-scale-in'>
						<div className='w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center'>
							<CheckCircle className='w-10 h-10 text-primary' />
						</div>
						<h1 className='font-heading text-2xl md:text-3xl font-bold text-foreground mb-4'>
							Заказ успешно оформлен!
						</h1>
						<p className='font-body text-muted-foreground mb-8'>
							Спасибо за ваш заказ! Мы свяжемся с вами в ближайшее время для
							подтверждения.
						</p>
						<Link
							to='/'
							className='inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-heading font-semibold rounded-md hover:bg-primary/90 transition-colors'
						>
							Вернуться на главную
						</Link>
					</div>
				</div>
			</Layout>
		)
	}

	return (
		<Layout>
			<div className='container mx-auto px-4 py-8 md:py-12'>
				{/* Back Link */}
				<Link
					to='/cart'
					className='inline-flex items-center gap-2 font-body text-muted-foreground hover:text-primary transition-colors mb-8'
				>
					<ArrowLeft className='w-4 h-4' />
					Вернуться в корзину
				</Link>

				<h1 className='font-heading text-3xl md:text-4xl font-bold text-foreground mb-8'>
					Оформление заказа
				</h1>

				<div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
					{/* Form */}
					<div className='lg:col-span-2'>
						<form onSubmit={handleSubmit} className='space-y-6'>
							<div className='bg-card rounded-lg shadow-soft p-6'>
								<h2 className='font-heading text-xl font-semibold text-foreground mb-6'>
									Контактные данные
								</h2>

								<div className='space-y-4'>
									{/* Name */}
									<div>
										<label
											htmlFor='name'
											className='block font-body text-sm font-medium text-foreground mb-2'
										>
											Имя <span className='text-destructive'>*</span>
										</label>
										<input
											type='text'
											id='name'
											name='name'
											value={formData.name}
											onChange={handleInputChange}
											placeholder='Введите ваше имя'
											className={`w-full px-4 py-3 bg-background border rounded-md font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${
												errors.name ? 'border-destructive' : 'border-border'
											}`}
										/>
										{errors.name && (
											<p className='mt-1 font-body text-sm text-destructive'>
												{errors.name}
											</p>
										)}
									</div>

									{/* Phone */}
									<div>
										<label
											htmlFor='phone'
											className='block font-body text-sm font-medium text-foreground mb-2'
										>
											Телефон <span className='text-destructive'>*</span>
										</label>
										<input
											type='tel'
											id='phone'
											name='phone'
											value={formData.phone}
											onChange={handleInputChange}
											placeholder='+996 (XXX) XXX-XXX'
											className={`w-full px-4 py-3 bg-background border rounded-md font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${
												errors.phone ? 'border-destructive' : 'border-border'
											}`}
										/>
										{errors.phone && (
											<p className='mt-1 font-body text-sm text-destructive'>
												{errors.phone}
											</p>
										)}
									</div>

									{/* City */}
									<div>
										<label
											htmlFor='city'
											className='block font-body text-sm font-medium text-foreground mb-2'
										>
											Город <span className='text-destructive'>*</span>
										</label>
										<input
											type='text'
											id='city'
											name='city'
											value={formData.city}
											onChange={handleInputChange}
											placeholder='Город доставки'
											className={`w-full px-4 py-3 bg-background border rounded-md font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${
												errors.city ? 'border-destructive' : 'border-border'
											}`}
										/>
										{errors.city && (
											<p className='mt-1 font-body text-sm text-destructive'>
												{errors.city}
											</p>
										)}
									</div>

									{/* Comment */}
									<div>
										<label
											htmlFor='comment'
											className='block font-body text-sm font-medium text-foreground mb-2'
										>
											Комментарий к заказу
										</label>
										<textarea
											id='comment'
											name='comment'
											value={formData.comment}
											onChange={handleInputChange}
											placeholder='Дополнительные пожелания...'
											rows={4}
											className='w-full px-4 py-3 bg-background border border-border rounded-md font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors resize-none'
										/>
									</div>
								</div>
							</div>

							<button
								type='submit'
								className='w-full px-6 py-4 bg-primary text-primary-foreground font-heading font-semibold text-lg rounded-md hover:bg-primary/90 transition-colors'
							>
								Подтвердить заказ
							</button>
						</form>
					</div>

					{/* Order Summary */}
					<div className='lg:col-span-1'>
						<div className='bg-card rounded-lg shadow-card p-6 sticky top-24'>
							<h2 className='font-heading text-xl font-semibold text-foreground mb-6'>
								Ваш заказ
							</h2>

							<div className='space-y-4 mb-6'>
								{items.map(item => (
									<div key={item.product.id} className='flex gap-3'>
										<div className='w-16 h-20 flex-shrink-0 rounded-md overflow-hidden bg-secondary'>
											<img
												src={item.product.image}
												alt={item.product.name}
												className='w-full h-full object-cover'
											/>
										</div>
										<div className='flex-1 min-w-0'>
											<p className='font-body text-sm text-foreground line-clamp-2'>
												{item.product.name}
											</p>
											<p className='font-body text-sm text-muted-foreground mt-1'>
												{item.quantity} шт.
											</p>
											<p className='font-heading text-sm font-semibold text-primary mt-1'>
												{formatPrice(item.product.price * item.quantity)}
											</p>
										</div>
									</div>
								))}
							</div>

							<div className='border-t border-border pt-4'>
								<div className='flex justify-between items-center'>
									<span className='font-heading text-lg font-semibold text-foreground'>
										Итого
									</span>
									<span className='font-heading text-2xl font-bold text-primary'>
										{formatPrice(totalPrice)}
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</Layout>
	)
}

export default Checkout
