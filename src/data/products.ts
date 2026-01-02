import belt from '@/assets/products/belt.jpg'
import chapanManas from '@/assets/products/chapan-manas.jpg'
import dressAikol from '@/assets/products/dress-aikol.jpg'
// import kalpak from '@/assets/products/kalpak.jpg'
import kidsCostume from '@/assets/products/kids-costume.jpg'
import kalpak from '@/assets/products/rfkgfr.jpg'
import vest from '@/assets/products/vest.jpg'

export interface Product {
	id: string
	name: string
	price: number
	description: string
	fullDescription: string
	image: string
	category: string
	inStock: boolean
}

export interface Category {
	id: string
	name: string
	description: string
}

export const categories: Category[] = [
	{
		id: 'women',
		name: 'Женская национальная одежда',
		description: 'Элегантные платья и костюмы с традиционной вышивкой',
	},
	{
		id: 'men',
		name: 'Мужская национальная одежда',
		description: 'Чапаны и костюмы для настоящих джигитов',
	},
	{
		id: 'headwear',
		name: 'Головные уборы',
		description: 'Калпаки и традиционные головные уборы',
	},
	{
		id: 'accessories',
		name: 'Аксессуары',
		description: 'Пояса, украшения и дополнения к образу',
	},
]

export const products: Product[] = [
	{
		id: '1',
		name: 'Женское платье «Айкөл»',
		price: 8500,
		description: 'Изысканное платье с традиционной вышивкой золотой нитью',
		fullDescription:
			'Роскошное кыргызское платье «Айкөл» — воплощение женственности и национальной традиции. Выполнено из высококачественного бархата глубокого бордового цвета с изящной ручной вышивкой золотой нитью. Традиционные орнаменты символизируют благополучие и процветание. Идеально подходит для торжественных мероприятий и праздников.',
		image: dressAikol,
		category: 'women',
		inStock: true,
	},
	{
		id: '2',
		name: 'Мужской чапан «Манас»',
		price: 12000,
		description: 'Величественный чапан с богатой вышивкой в стиле эпоса',
		fullDescription:
			'Мужской чапан «Манас» — это не просто одежда, а символ кыргызской мужественности и благородства. Вдохновлённый великим эпосом, этот чапан украшен богатой вышивкой с традиционными орнаментами. Изготовлен из плотного бархата с шёлковой подкладкой. Подходит для особых случаев и праздников.',
		image: chapanManas,
		category: 'men',
		inStock: true,
	},
	{
		id: '3',
		name: 'Калпак ручной работы',
		price: 2500,
		description: 'Традиционный белый калпак с чёрной вышивкой',
		fullDescription:
			'Калпак — символ кыргызской идентичности и гордости. Этот головной убор изготовлен вручную из натурального войлока с изящной чёрной вышивкой традиционных орнаментов. Каждый калпак уникален благодаря ручной работе мастеров. Идеален как для повседневного ношения, так и для праздничных мероприятий.',
		image: kalpak,
		category: 'headwear',
		inStock: true,
	},
	{
		id: '4',
		name: 'Национальный пояс',
		price: 1800,
		description: 'Кожаный пояс с латунной пряжкой и орнаментом',
		fullDescription:
			'Национальный кожаный пояс — важный элемент традиционного костюма. Выполнен из натуральной кожи с богато украшенной латунной пряжкой. Орнаменты на пряжке выполнены в традиционном стиле и символизируют силу и единство. Отлично дополняет как мужской, так и женский национальный костюм.',
		image: belt,
		category: 'accessories',
		inStock: true,
	},
	{
		id: '5',
		name: 'Вышитый жилет',
		price: 6000,
		description: 'Бархатный жилет с золотой вышивкой ручной работы',
		fullDescription:
			'Элегантный вышитый жилет — универсальный элемент гардероба, который добавит национальный колорит любому образу. Изготовлен из мягкого бархата глубокого бордового цвета с изысканной ручной вышивкой золотой нитью. Традиционные цветочные мотивы создают неповторимый узор.',
		image: vest,
		category: 'accessories',
		inStock: true,
	},
	{
		id: '6',
		name: 'Детский национальный костюм',
		price: 5000,
		description: 'Яркий праздничный костюм для маленьких кыргызстанцев',
		fullDescription:
			'Детский национальный костюм — прекрасный способ познакомить ребёнка с культурным наследием Кыргызстана. Яркие цвета и традиционные орнаменты создают праздничное настроение. Костюм изготовлен из качественных материалов, безопасных для детской кожи. Идеально подходит для праздников и фотосессий.',
		image: kidsCostume,
		category: 'women',
		inStock: true,
	},
]

export const getProductsByCategory = (categoryId: string): Product[] => {
	return products.filter(product => product.category === categoryId)
}

export const getProductById = (id: string): Product | undefined => {
	return products.find(product => product.id === id)
}

export const formatPrice = (price: number): string => {
	return `${price.toLocaleString('ru-RU')} сом`
}
