import { TokenData } from "@Shared/domain/TokenDecoder/TokenData";

declare global {
    namespace Express {
        interface Request {
            tokenData?: TokenData;
        }
    }
}

export { };