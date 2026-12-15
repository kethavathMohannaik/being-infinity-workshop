var express = require("express");
var app = express();
var port = process.env.PORT || 8000;

app.use(express.static("frontend"));

app.listen(port, function() {
    console.log("sever is running on port: http://localhost:" + port);

})