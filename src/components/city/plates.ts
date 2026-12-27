const urls = import.meta.glob<string>('./plates/*.webp', { eager: true, query: '?url', import: 'default' });

export const plate = (key: string) => urls[`./plates/${key}.webp`];
