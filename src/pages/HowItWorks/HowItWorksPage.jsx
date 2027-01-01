import HowItWorks from '../../components/HowItWorks/HowItWorks'
import useDocumentMeta from '../../hooks/useDocumentMeta'

export default function HowItWorksPage() {
  useDocumentMeta('How It Works', 'Learn how to book a Snapshoot creator and receive your edited reels.')
  return <HowItWorks />
}
