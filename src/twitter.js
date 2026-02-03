import contractABI from './abi.js';

const contractAddress = '0xD26B865413F8A316890A2c7A19b515F0bD4c9E25';

let web3 = new Web3(window.ethereum);
let contract = new web3.eth.Contract(contractABI, contractAddress);

function renderpage(){
  let tweets;
  async function getAccount() {
    if(window.ethereum){
      try{
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts'})
        return accounts[0];
      }catch(err){
        if (err.code === 4001) {
          console.log("Please connect to MetaMask.");
        } else {
          console.error(err);
        }
      }
    }else{
      console.log("No Wallet detected")
    }
  }

  function formatAddress(account){
    return `${account.slice(0,6)}...${account.slice(-4)}`
  }

  async function renderTweets(){
    let tempTweets = [];
    tempTweets = await contract.methods.getAllTweet().call();
    tweets = [...tempTweets];
    tweets.sort((a,b)=> b.timestamp - a.timestamp );
    let tweetHTML = '';
    tweets.forEach((tweet)=>{
      tweetHTML +=`
      <div class="tweet-box">
        <div class="profile-pic-container">
          <img class="profile-pic" src="./images/download.png" alt="">
        </div>
        <div class="tweet-info-container">
          <div class="acc-no">  0xccCB...Ab58</div>
          <div class="tweet-content">${tweet.content}</div>
          <button class="like-btn js-like-btn"
          data-tweet-id = ${tweet.id}>
            <img class="like-btn-image" src="images/like-btn.svg" alt="">
            <div class="like-text">${tweet.likes}</div>
          </button>
        </div>
      </div>
      `;

    });


    document.querySelector('.js-tweet-container').innerHTML = tweetHTML;
    document.querySelectorAll('.js-like-btn').forEach((button)=>{
      button.addEventListener('click',async()=>{
        const {tweetId} = button.dataset;
        const account =await getAccount();
        await contract.methods.likeTweet(account, tweetId).send({from: account});
        renderTweets();
      });
    });
  }

  async function createTweet(){
    
    const account = await getAccount();
    const content = document.querySelector('.js-input-field').value;
    await contract.methods.createTweet(content).send({from: account});
    renderTweets();
    
  }


  document.querySelector('.js-connect-wallet-btn').addEventListener('click',async()=>{
    const account = await getAccount();
    document.querySelector('.js-connected-field').innerText = `Connected: ${formatAddress(account)}`;
    renderTweets(account);
    document.querySelector('.js-connected-field').style.display = 'block';
    document.querySelector('.js-container2').style.display = 'block';
    
  });

  document.querySelector('.js-tweet-btn').addEventListener('click',async ()=>{
    const textAreaElem =document.querySelector('.js-tweet-btn');
    textAreaElem.innerHTML = '<div class="spinner"></div>';
    createTweet();
    textAreaElem.innerHTML = 'Tweet';
  });

  
}
renderpage();