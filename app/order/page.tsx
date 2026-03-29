import OrderPage from '@/components/OrderPage'

export const metadata = {
  title: 'Order Now | Mr. Biggs Bar & Grill',
  description: 'Order your Mr. Biggs favorites for delivery or takeout. Fast delivery, fresh food, open until 1:45 AM.',
}

export default function Order() {
  return (
    <div className="pt-20 md:pt-24">
      <OrderPage />
    </div>
  )
}

