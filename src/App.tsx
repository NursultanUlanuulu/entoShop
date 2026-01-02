// import { Toaster as Sonner } from '@/components/ui/sonner'
// import { Toaster } from '@/components/ui/toaster'
// import { TooltipProvider } from '@/components/ui/tooltip'
import { CartProvider } from '@/context/CartContext'
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
// import Cart from './pages/Cart'
// import Catalog from './pages/Catalog'
// import Checkout from './pages/Checkout'
// import Index from './pages/Index'
// import NotFound from './pages/NotFound'
// import ProductDetail from './pages/ProductDetail'

import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@radix-ui/react-tooltip'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Index from './pages'
import Cart from './pages/Cart'
import Catalog from './pages/Catalog'
import Checkout from './pages/Checkout'
import NotFound from './pages/NotFound'
import ProductDetail from './pages/ProductDetail'

// const queryClient = new QueryClient()

const App = () => (
	// <QueryClientProvider client={queryClient}>
	<CartProvider>
		<TooltipProvider>
			{/* <Toaster /> */}
			<Sonner />
			<BrowserRouter>
				<Routes>
					<Route path='/' element={<Index />} />
					<Route path='/catalog' element={<Catalog />} />
					<Route path='/product/:id' element={<ProductDetail />} />
					<Route path='/cart' element={<Cart />} />
					<Route path='/checkout' element={<Checkout />} />
					<Route path='*' element={<NotFound />} />
				</Routes>
			</BrowserRouter>
		</TooltipProvider>
	</CartProvider>
	// </QueryClientProvider>
)

export default App
