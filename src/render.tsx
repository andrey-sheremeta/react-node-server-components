import ReactDOMServer from "react-dom/server";
import type { Request, Response } from "express";
import App from './App.tsx';

export function renderSSR(req: Request, res: Response) {
    const { pipe } = ReactDOMServer.renderToPipeableStream(
            <App />,
        {
            onShellReady() {
                res.statusCode = 200;
                res.setHeader("content-type", "text/html");
                pipe(res);
            },
        }
    );
}
