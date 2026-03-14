const audio = document.getElementById('bgMusic');

function openAndPlay() {
    document.getElementById('envelope').classList.toggle('open');
    if (audio.paused) {
        audio.play().catch(err => console.log("Audio play blocked by browser"));
    }
}

function showSalami(e) {
    e.stopPropagation();
    document.getElementById('salamiModal').style.display = 'flex';
}

function giveSalami(amount) {
    // আগের মডাল বন্ধ করা
    document.getElementById('salamiModal').style.display = 'none';
    
    const takaModal = document.getElementById('takaModal');
    const takaImg = document.getElementById('takaImg');
    const takaText = document.getElementById('takaText');

    // টাকার ছবির লিঙ্ক (এগুলো কাজ না করলে নিজের গিটহাবে আপলোড করে লিঙ্ক দিতে পারেন)
    let imgUrl = "";
    if(amount === 1000) imgUrl = "https://i.ibb.co/XfRk9Y0/1000taka.jpg"; 
    if(amount === 500) imgUrl = "https://i.ibb.co/mS7S8Gq/500taka.jpg";
    if(amount === 200) imgUrl = "https://i.ibb.co/0Ym6YmY/200taka.jpg";

    takaImg.src = imgUrl;
    takaText.innerText = "অভিনন্দন! আপনি " + amount + " টাকা সালামি পেয়েছেন। 🧧";
    
    // টাকা দেখানোর মডাল চালু
    takaModal.style.display = 'flex';
}