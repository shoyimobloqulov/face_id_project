console.log('hello world')

const getCookie = (name) => {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

const csrftoken = getCookie('csrftoken');

const video = document.getElementById('video-element')
const image = document.getElementById('img-element')
const captureBtn = document.getElementById('capture-btn')
const reloadBtn = document.getElementById('reload-btn')

reloadBtn.addEventListener('click', () => {
    window.location.reload()
})

if (navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({video: true})
    .then((stream) => {
        video.srcObject = stream

        captureBtn.addEventListener('click', e => {
            e.preventDefault()
            captureBtn.classList.add('not-visible')

            // --- CANVAS ORQALI RASMGA OLISH (IMAGE CAPTURE O'RNIGA) ---
            const canvas = document.createElement('canvas')
            canvas.width = video.videoWidth
            canvas.height = video.videoHeight
            const ctx = canvas.getContext('2d')
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
            
            // Rasmni Base64 formatida olish
            const base64data = canvas.toDataURL('image/png')
            
            // Rasmni ekranda ko'rsatish
            const img = new Image()
            img.src = base64data
            img.width = 240 // yoki o'zingizga mos o'lcham
            image.append(img)
            
            video.classList.add('not-visible')

            // AJAX orqali yuborish
            const fd = new FormData()
            fd.append('csrfmiddlewaretoken', csrftoken)
            fd.append('photo', base64data)

            $.ajax({
                type: 'POST',
                url: '/classify/',
                enctype: 'multipart/form-data',
                data: fd,
                processData: false,
                contentType: false,
                success: (resp) => {
                    console.log(resp)
                    // Agar login muvaffaqiyatli bo'lsa, asosiy sahifaga yuborish
                    if (resp.success) {
                         window.location.href = window.location.origin
                    } else {
                         console.log("Tanib bo'lmadi")
                         alert("Yuz tanilmadi, qaytadan urinib ko'ring")
                         window.location.reload()
                    }
                },
                error: (err) => {
                    console.log(err)
                }
            })
        });
    })
    .catch(error => {
        console.log("Kameraga ulanishda xato!", error);
    });
}