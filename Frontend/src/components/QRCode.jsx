import { useState, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { X, Download, Share2 } from 'lucide-react'

function QRCode({ onClose }) {
  const [appUrl, setAppUrl] = useState('')

  useEffect(() => {
    // Get current URL
    const url = window.location.origin
    setAppUrl(url)
  }, [])

  const handleDownload = () => {
    const svg = document.getElementById('qr-code-svg')
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()

    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)
      const pngFile = canvas.toDataURL('image/png')
      const downloadLink = document.createElement('a')
      downloadLink.download = 'staysafe-student-qr.png'
      downloadLink.href = pngFile
      downloadLink.click()
    }

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)))
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'StaySafe Student',
          text: 'Skeniraj QR kod da otvoriš StaySafe Student aplikaciju',
          url: appUrl
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(appUrl)
      alert('URL je kopiran u clipboard!')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">QR Kod aplikacije</h2>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
          )}
        </div>

        <div className="flex flex-col items-center space-y-6">
          <div className="bg-white p-4 rounded-xl">
            <QRCodeSVG
              id="qr-code-svg"
              value={appUrl}
              size={256}
              level="H"
              includeMargin={true}
            />
          </div>

          <div className="text-center">
            <p className="text-gray-400 text-sm mb-2">Skeniraj QR kod da otvoriš aplikaciju</p>
            <p className="text-blue-500 font-mono text-sm break-all">{appUrl}</p>
          </div>

          <div className="flex gap-4 w-full">
            <button
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              <Download className="w-5 h-5" />
              Preuzmi
            </button>
            <button
              onClick={handleShare}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg transition-colors"
            >
              <Share2 className="w-5 h-5" />
              Podijeli
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QRCode

