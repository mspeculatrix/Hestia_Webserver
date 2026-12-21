const whepUrl = 'http://10.0.150.50:8889/cam/whep'
let videoEl

async function startWhep() {
	const pc = new RTCPeerConnection()

	pc.ontrack = (event) => {
		if (event.streams && event.streams[0]) {
			videoEl.srcObject = event.streams[0]
		} else {
			const stream = new MediaStream([event.track])
			videoEl.srcObject = stream
		}
	}

	pc.addTransceiver('video', { direction: 'recvonly' })

	const offer = await pc.createOffer()
	await pc.setLocalDescription(offer)

	// Wait for ICE candidate gathering so the SDP offer includes local/network candidates
	await new Promise((resolve) => {
		if (pc.iceGatheringState === "complete") {
			resolve()
			return
		}
		pc.onicegatheringstatechange = () => {
			if (pc.iceGatheringState === "complete") {
				resolve()
			}
		}
	})

	const res = await fetch(whepUrl, {
		method: 'POST',
		headers: { 'Content-Type': 'application/sdp' },
		body: pc.localDescription.sdp,
	})

	if (!res.ok) {
		throw new Error(`WHEP request failed: ${res.status}`)
	}

	const answerSdp = await res.text()
	await pc.setRemoteDescription({ type: 'answer', sdp: answerSdp })
}


window.addEventListener('DOMContentLoaded', () => {
	videoEl = document.getElementById('cam')

	startWhep().catch((err) => console.error('WHEP error:', err))
})
