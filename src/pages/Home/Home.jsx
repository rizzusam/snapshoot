import PortfolioPreview from "../../components/PortfolioPreview/PortfolioPreview"
import Hero from '../../components/Hero/Hero'
import useDocumentMeta from '../../hooks/useDocumentMeta'

export default function Home() {
  useDocumentMeta(null, 'Book a Snapshoot creator for weddings, birthdays, fashion, corporate events and brand shoots — and get professionally edited reels ready to share in minutes.')
  return <><Hero /><PortfolioPreview /></>
}
