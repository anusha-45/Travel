const express=require('express');

//Write missing code here
const router = express.Router();
// ---------- In-memory "database" ----------


const posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"]
  
  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"]
    
  }
];


// ---------- Routes ----------

// GET all posts, with search via query parameters

//   GET /api/posts?tag=japan&author=ravi

 router.get("/api/posts", (req, res) => {
 //Write code here
    const { tag, author } = req.query;
    let result = posts;

    if (tag) {
        result = result.filter((post) => post.tags.includes(tag));
    }

    if (author) {
        result = result.filter(
            (post) => post.author.toLowerCase() === author.toLowerCase()
        );
    }

    res.send(result);
});


// GET one post
router.get('/api/posts/:id', (req, res) => {
 //Write code here
    const ind = req.params.id;
    const result = posts.find((item) => item.id == ind);

    if (result) {
        res.send(result);
    } else {
        res.status(404).send("no post found");
    }
});

// POST create a post
router.post('/api/posts', (req, res) => {
 //Write code here
    const addedPost = req.body;
    console.log(addedPost);
    posts.push(addedPost);
    res.send(posts);
});

router.put('/api/posts/:id', (req, res) => {
    const ind = req.params.id;
    const post_update = req.body;
    const index = posts.findIndex((item) => item.id == ind);

    if (index !== -1) {
        post_update.id = Number(ind);
        posts.splice(index, 1, post_update);
        res.status(200).send(posts);
    } else {
        res.status(404).send('no post found to update');
    }
});
// DELETE a post
router.delete('/api/posts/:id', (req, res) => {
//Write code here
    const ind = req.params.id;
    const index = posts.findIndex((item) => item.id == ind);

    if (index !== -1) {
        posts.splice(index, 1);
        res.status(200).send(posts);
    } else {
        res.status(404).send('no post found to delete');
    }
});


module.exports = router;