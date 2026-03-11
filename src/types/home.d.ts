export type BannerItem = {
	hrefUrl: String,
	id: string,
	imgUrl: string,
	type: number
}

export type CategoryItem = {
	id: string,
	name: string,
	icon: string
}

export type HotMutliItem = {
	id: string,
	alt: string,
	pictures: string[],
	target: string,
	title: string,
	type: string
}

export type GuessItem = {
	decs: string,
	id: string,
	name: string,
	orderNum: number,
	picture: string,
	price: number
}