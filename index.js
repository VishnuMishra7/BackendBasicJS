const express = require('express')
const app = express()
const port = process.env.PORT ||4000
const githubObj={
    "login": "VishnuMishra7",
    "id": 210651039,
    "node_id": "U_kgDODI5Hnw",
    "avatar_url": "https://avatars.githubusercontent.com/u/210651039?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/VishnuMishra7",
    "html_url": "https://github.com/VishnuMishra7",
    "followers_url": "https://api.github.com/users/VishnuMishra7/followers",
    "following_url": "https://api.github.com/users/VishnuMishra7/following{/other_user}",
    "gists_url": "https://api.github.com/users/VishnuMishra7/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/VishnuMishra7/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/VishnuMishra7/subscriptions",
    "organizations_url": "https://api.github.com/users/VishnuMishra7/orgs",
    "repos_url": "https://api.github.com/users/VishnuMishra7/repos",
    "events_url": "https://api.github.com/users/VishnuMishra7/events{/privacy}",
    "received_events_url": "https://api.github.com/users/VishnuMishra7/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": null,
    "company": null,
    "blog": "",
    "location": null,
    "email": null,
    "hireable": null,
    "bio": null,
    "twitter_username": null,
    "public_repos": 18,
    "public_gists": 0,
    "followers": 0,
    "following": 1,
    "created_at": "2025-05-07T06:02:51Z",
    "updated_at": "2025-08-14T04:47:17Z"
  }

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get("/github",(req,res)=>{
    res.json(githubObj)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
