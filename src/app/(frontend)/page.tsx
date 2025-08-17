import PageTemplate, { generateMetadata } from './[slug]/page'
import LightRaysBackground from '@/components/LightRaysBackground'
import Preloader from '@/components/Preloader'

export default function HomePage(props: any) {
  return (
    <>
      <Preloader />
      <LightRaysBackground />
      <PageTemplate {...props} />
    </>
  )
}

export { generateMetadata }