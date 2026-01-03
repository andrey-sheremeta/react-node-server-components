import ReactDOMServer from "react-dom/server";
import type { Request, Response } from "express";
import App from './App.tsx';

export function renderSSR(req: Request, res: Response) {
    const { pipe } = ReactDOMServer.renderToPipeableStream(
            <App />,
        {
            onAllReady() {
                res.statusCode = 200;
                res.setHeader("content-type", "text/html");
                res.setHeader('Cache-Control', 'max-age=3156000');
                pipe(res);
            },
        }
    );
}
