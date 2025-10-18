require('dotenv').config()
const express = require('express')
const app = express()
const port = 5000
const githubdata = {
  "login": "Mashle001",
  "id": 177291041,
  "node_id": "U_kgDOCpE_IQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/177291041?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Mashle001",
  "html_url": "https://github.com/Mashle001",
  "followers_url": "https://api.github.com/users/Mashle001/followers",
  "following_url": "https://api.github.com/users/Mashle001/following{/other_user}",
  "gists_url": "https://api.github.com/users/Mashle001/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Mashle001/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Mashle001/subscriptions",
  "organizations_url": "https://api.github.com/users/Mashle001/orgs",
  "repos_url": "https://api.github.com/users/Mashle001/repos",
  "events_url": "https://api.github.com/users/Mashle001/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Mashle001/received_events",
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
  "public_repos": 1,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2024-08-02T04:36:43Z",
  "updated_at": "2025-10-18T11:53:34Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/login', (req, res) => {
    res.send('Login Page')
})
app.get('/githubdata', (req, res) => {
    res.json(githubdata)
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
}) 
 