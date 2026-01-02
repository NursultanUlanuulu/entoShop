import { Link } from 'react-router-dom'

const Footer = () => {
	return (
		<footer className='bg-primary text-primary-foreground mt-auto'>
			<div className='container mx-auto px-4 py-12'>
				<div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
					{/* Brand */}
					<div>
						<h3 className='font-heading text-2xl font-bold mb-4'>БАЙЫРЫК</h3>
						<p className='font-body text-sm opacity-90 leading-relaxed'>
							Аутентичная кыргызская национальная одежда ручной работы.
							Сохраняем традиции, создаём красоту.
						</p>
					</div>

					{/* Links */}
					<div>
						<h4 className='font-heading text-lg font-semibold mb-4'>
							Навигация
						</h4>
						<ul className='space-y-2'>
							<li>
								<Link
									to='/'
									className='font-body text-sm opacity-90 hover:opacity-100 transition-opacity'
								>
									Главная
								</Link>
							</li>
							<li>
								<Link
									to='/catalog'
									className='font-body text-sm opacity-90 hover:opacity-100 transition-opacity'
								>
									Каталог
								</Link>
							</li>
							<li>
								<Link
									to='/cart'
									className='font-body text-sm opacity-90 hover:opacity-100 transition-opacity'
								>
									Корзина
								</Link>
							</li>
						</ul>
					</div>

					{/* Contact */}
					<div>
						<h4 className='font-heading text-lg font-semibold mb-4'>
							Контакты
						</h4>
						<ul className='space-y-2 font-body text-sm opacity-90'>
							<li>г. Бишкек, Кыргызстан</li>
							<li>+996 (555) 123-456</li>
							<li>info@baiyrky.kg</li>
						</ul>
					</div>
				</div>

				<div className='border-t border-primary-foreground/20 mt-8 pt-8 text-center'>
					<p className='font-body text-sm opacity-75'>
						© 2024 Байырык. Все права защищены.
					</p>
				</div>
			</div>
		</footer>
	)
}

export default Footer
