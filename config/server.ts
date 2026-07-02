import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // `.env` ke URL key se dynamic read karne ke liye:
  url: env('URL', 'https://api.amitrealestate.in'), 
  // Dockploy/Nginx proxy redirect loop ko todne ke liye configuration
  proxy: env.bool('PROXY', true), 
  app: {
    keys: env.array('APP_KEYS'),
  },
});

export default config;
