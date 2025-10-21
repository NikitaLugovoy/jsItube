let express = require(`express`);
let app = express();
let port = 3000;

app.listen(port, function () {
    console.log(`http://localhost:${port}`);
})


// Раздача статики
app.use(express.static(`public`));


// Настройка handlebars
const hbs = require('hbs');
app.set('views', 'views');
app.set('view engine', 'hbs');


let mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/itube')

let schemaVideos = new mongoose.Schema({
    title : String,
    author : String,
    preview : String,
    likes : Number,
    youtube : String
});

let Videos = mongoose.model('videos', schemaVideos)

let schemaBloggers = new mongoose.Schema({
    username : String,
    avatar : String,
    followers : Number
});

let Bloggers = mongoose.model('bloggers', schemaBloggers)

// Роуты
app.get('/', async function (req, res) {
    let data = await Videos.find({}).sort({
        likes:-1
    }).limit(10);
    console.log(data);
    res.render(`index`, { videos: data });
});

app.get('/video', async function (req, res) {
    let id = req.query.id;
    let data = await Videos.find({
        _id : id
    });
    console.log(data[0].author)
    let data2 = await Videos.find({
        author : data[0].author
    }).limit(3);
    res.render(`video`,{ videos: data[0] , data2:data2});
});

app.get('/blogger', async function (req, res) {
    let author = req.query.author;
    console.log(author);
    let data = await Bloggers.find({
        username:author
    });
    let datavideos = await Videos.find({
        author : author
    });
    console.log(data[0]);
    res.render(`blogger`, { videos: data[0],datavideos:datavideos});
});