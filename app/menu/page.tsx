import MenuPage from '@/components/MenuPage'

export const metadata = {
  title: 'Menu | Mr. Biggs Bar & Grill',
  description: 'View our full menu featuring burgers, wings, fish & chips, and more. Order online for delivery or takeout.',
}

export default function Menu() {
  return (
    <div className="pt-20 md:pt-24">
      <MenuPage />
    </div>
  )
}

