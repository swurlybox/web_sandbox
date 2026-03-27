/* External Library imports */
import create_express_app, {static as serve_static} from "express";
import morgan from "morgan";

/* Custom imports */
import root_router from "./routes/index.mjs";
import user_router from "./routes/users.mjs";

const app = create_express_app();

app.set("views", "./src/views");
app.set("view engine", "ejs");

app.use(morgan("dev"));
app.use(serve_static("src/public"));

app.use("/user", user_router);
app.use("/", root_router);

app.listen(3000, () => {
    console.log("Server is listening");
})