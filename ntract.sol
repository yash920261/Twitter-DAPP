// SPDX-License-Identifier: MIT
pragma solidity 0.8.31;

contract X {
    uint256 MAX_TWEET_LENGTH = 280;

    struct Tweet{
        uint256 id;
        address author;
        string content;
        uint256 timestamp;
        uint256 likes;
    }
    address private owner;
    constructor(){
        owner = msg.sender;
    }
    mapping( address => Tweet[] ) private tweets;

    function createTweet(string memory _tweet) public {
        require(bytes(_tweet).length < MAX_TWEET_LENGTH, "Too Long");
        Tweet memory newTweet = Tweet({
            id : tweets[msg.sender].length,
            author : msg.sender,
            content : _tweet,
            timestamp : block.timestamp,
            likes : 0
        });
        tweets[msg.sender].push(newTweet);
    }
    function getTweet(uint256 _i) public view returns(Tweet memory){
        return tweets[owner][_i];
    }
    function getAllTweet() public view returns(Tweet[] memory){
        return tweets[owner];
    }
    modifier onlyOwner(){
        require(msg.sender == owner, "Only Owner Allowed" );
        _;
    }
    function changeMaxTweetLength(uint256 newTweetLength) public onlyOwner {
        MAX_TWEET_LENGTH = newTweetLength;
    }

    function likeTweet(address _owner, uint256 _i) public{
        tweets[_owner][_i].likes++;
    }
    function unlikeTweet(address _owner, uint256 _i) public{
        tweets[_owner][_i].likes--;
    }
}