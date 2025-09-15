declare module '*.svg' {
    import * as React from 'react';
    const Component: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    export default Component;
}
declare module '*.module.css' {
    const classes: { [key: string]: string };
    export default classes;
}
