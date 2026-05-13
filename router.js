const fs = require('fs');


let requestHandler = (req, res) => {
    const url = req.url;
    const method = req.method;
    let name = "Vijay";

    // Route 1 — show form
    if (url === "/") {
        res.setHeader("Content-type", "text/html");
        res.write("<html>");
        res.write("<head><title>Learning node.js</title></head>");
        res.write("<body>");
        res.write("<h1>Beginner of node.js</h1>");
        res.write('<form action="/message" method="POST">');
        res.write('<input name="inp" type="text" placeholder="Type something..." />');
        res.write('<button type="submit">Click</button>');
        res.write("</form>");
        res.write("</body>");
        res.write("</html>");
        return res.end();
    }

    // Route 2 — handle form submit
    if (url === "/message" && method === "POST") {
        let getValue = [];
        req.on("data", (chunk) => {
            console.log("chunk");
            getValue.push(chunk);
        });
        req.on("end", () => {
            const parseBody = Buffer.concat(getValue).toString();
            console.log(parseBody);
            const message1 = parseBody.split("=");
            const message2 = message1[1].split("+");
            console.log(message2);
            fs.writeFileSync("Dummy-File", message2[1]);
        });

        res.setHeader("Location", "/");
        res.statusCode = 302;
        return res.end();
    }
}

module.exports = {handler: requestHandler, someText: 'some text'};