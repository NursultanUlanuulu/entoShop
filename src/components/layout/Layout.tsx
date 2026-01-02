import { ReactNode } from 'react'
import Footer from './Footer'
import Header from './Header'

interface LayoutProps {
	children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
	return (
		<div className='min-h-screen flex flex-col bg-background ornament-pattern'>
			<Header />
			<main className='flex-1'>{children}</main>
			<Footer />
		</div>
	)
}

export default Layout
