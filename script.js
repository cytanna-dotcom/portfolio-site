/*PopUp controls*/
function openPopup(aboutPopup) {
	const popup = document.getElementById(aboutPopup)
	popup.style.display = "block"
}

function closePopup(aboutPopup) {
	const popup = document.getElementById(aboutPopup)
	popup.style.display = "none"
}

function openPopup(contactPopup) {
	const popup = document.getElementById(contactPopup)
	popup.style.display = "block"
}

function closePopup(contactPopup) {
	const popup = document.getElementById(contactPopup)
	popup.style.display = "none"
}

function openPopup(faqPopup) {
	const popup = document.getElementById(faqPopup)
	popup.style.display = "block"
}

function closePopup(faqPopup) {
	const popup = document.getElementById(faqPopup)
	popup.style.display = "none"
}

function makeDraggable(popup) {
	const header = popup.querySelector(".pop-header")

	let isDragging = false
	let offsetX, offsetY

	header.onmousedown = function (e) {
		isDragging = true

		offsetX - popup.offsetLeft
		offsetY - popup.offsetTop

		document.onmousemove = function (e) {
			if (!isDragging) return
		}
	}
}
