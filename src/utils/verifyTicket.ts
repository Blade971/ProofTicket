import * as nacl from 'tweetnacl';
import bs58 from 'bs58';

export const verifyTicketAuthenticity = (qrJson: string) => {
    try {
        const { m, s, p } = JSON.parse(qrJson);
        const isVerified = nacl.sign.detached.verify(
            new TextEncoder().encode(m),
            bs58.decode(s),
            bs58.decode(p)
        );
        if (!isVerified) throw new Error("Firma inválida");
        const [idPart, userPart] = m.split('|');
        return {
            valid: true,
            eventId: idPart.split(':')[1],
            user: userPart.split(':')[1]
        };
    } catch (e: any) {
        return { valid: false, error: e.message };
    }
};