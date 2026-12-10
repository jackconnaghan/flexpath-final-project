//small wrapper for extracting roles from the token
//will inform whether or not a user sees admin controls

export function getRoles(token) {
    try {
        //token arrives as three parts: headers, payload, and signature separated by .
        //payload holds things like sub, authorities, uid, etc.
        //we need to extract the middle section of the token and assign it to a \
        //local variable called "payload"
        //JWT token arrives as Base64URL, which has - in place of + 
        //and _ in place of /
        //if we revert those back, we have Base64 instead of Base64URL
        const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        //atob(string) decodes a string that's been encoded with Base64 encoding,
        //which is how we just enxocide the payload section of the JWT
        return JSON.parse(atob(payload)).authorities ?? [];
    } catch {
        return [];   // a malformed or corrupted token in storage → treat as no roles
    }

    //was good to have explanations online for this thank you
}