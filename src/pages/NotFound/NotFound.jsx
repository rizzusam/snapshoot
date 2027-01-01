import MagneticButton from '../../components/MagneticButton/MagneticButton'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import './NotFound.css'

export default function NotFound() {
  useDocumentMeta('Page not found')
  return (
    <div className="nf container">
      <div className="nf__frame" aria-hidden="true"><span /><span /><span /><span /></div>
      <span className="mono nf__code"><i /> 404 · Out of frame</span>
      <h1 className="nf__title">This shot didn't<br />make the edit.</h1>
      <MagneticButton to="/" variant="ghost">Back to home</MagneticButton>
    </div>
  )
}
