declare const VERSION: string;
declare const SERVER_API_URL: string;
declare const DEVELOPMENT: string;
declare module '*.json' {
  const value: any;
  export default value;
}

declare module '*.scss' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '@microservicedemo/entities-routes' {
  const _default: () => import('react').React.JSX.Element;
  export default _default;
}

declare module '@microservicedemo/entities-menu' {
  const _default: () => import('react').React.JSX.Element;
  export default _default;
}

declare module '@microservicedemo2/entities-routes' {
  const _default: () => import('react').React.JSX.Element;
  export default _default;
}

declare module '@microservicedemo2/entities-menu' {
  const _default: () => import('react').React.JSX.Element;
  export default _default;
}

declare module '@microservicedemo1/entities-routes' {
  const _default: () => import('react').React.JSX.Element;
  export default _default;
}

declare module '@microservicedemo1/entities-menu' {
  const _default: () => import('react').React.JSX.Element;
  export default _default;
}
