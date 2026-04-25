import e from "express";
import { Response, Request } from "express";

const app = e();

app.listen(3000, () => {
    console.log("Servidor Rodando na porta 3k")
    }
)

app.get("/", (req: Request, res: Response) => {
    res.send("Hello World")
})