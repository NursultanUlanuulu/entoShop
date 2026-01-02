import { useCart } from '@/context/CartContext'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = () => {
	const { totalItems } = useCart()
	const location = useLocation()
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

	const navLinks = [
		{ path: '/', label: 'Главная' },
		{ path: '/catalog', label: 'Каталог' },
		{ path: '/cart', label: 'Корзина' },
	]

	const isActive = (path: string) => {
		if (path === '/') return location.pathname === '/'
		return location.pathname.startsWith(path)
	}

	return (
		<header className='sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border'>
			<div className='container mx-auto px-4'>
				<div className='flex items-center justify-between h-16 md:h-20'>
					{/* Logo */}
					<Link to='/' className='flex items-center gap-2'>
						<span className='font-heading text-xl md:text-2xl font-bold text-primary tracking-wide'>
							БАЙЫРЫК
						</span>
					</Link>

					{/* Desktop Navigation */}
					<nav className='hidden md:flex items-center gap-8'>
						{navLinks.map(link => (
							<Link
								key={link.path}
								to={link.path}
								className={`font-body text-sm tracking-wide transition-colors hover:text-primary ${
									isActive(link.path)
										? 'text-primary font-semibold'
										: 'text-muted-foreground'
								}`}
							>
								{link.label}
							</Link>
						))}
					</nav>

					{/* Cart Icon */}
					<div className='flex items-center gap-4'>
						<Link
							to='/cart'
							className='relative p-2 hover:bg-secondary rounded-full transition-colors'
						>
							<ShoppingBag className='w-5 h-5 text-foreground' />
							{totalItems > 0 && (
								<span className='absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center'>
									{totalItems}
								</span>
							)}
						</Link>

						{/* Mobile Menu Button */}
						<button
							className='md:hidden p-2 hover:bg-secondary rounded-full transition-colors'
							onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						>
							{mobileMenuOpen ? (
								<X className='w-5 h-5 text-foreground' />
							) : (
								<Menu className='w-5 h-5 text-foreground' />
							)}
						</button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{mobileMenuOpen && (
					<nav className='md:hidden py-4 border-t border-border animate-fade-in'>
						{navLinks.map(link => (
							<Link
								key={link.path}
								to={link.path}
								onClick={() => setMobileMenuOpen(false)}
								className={`block py-3 font-body text-sm tracking-wide transition-colors hover:text-primary ${
									isActive(link.path)
										? 'text-primary font-semibold'
										: 'text-muted-foreground'
								}`}
							>
								{link.label}
							</Link>
						))}
					</nav>
				)}
			</div>
		</header>
	)
}

export default Header
