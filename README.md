# No Child Missed

**Prototip edukativ i përfunduar nga [Arjanit Gojani](https://github.com/arjanyy).**

A local demonstration of family appointment tracking, reminders and communication between parents and providers. Next.js and TypeScript power the interface. The NestJS API stores sample data in memory and resets on restart.

**Use fictional data only.** This educational prototype includes shared demo accounts and simulated records. Keep it on localhost. It is unsuitable for real patient data, clinical decisions or production use.

## Start the API

Use Node.js 22. In the project folder run

```bash
cd backend
npm ci
npm run build
npm run start:prod
```

Open [Swagger](http://127.0.0.1:4000/api/docs). A temporary signing secret is generated at startup.

## Start the interface

In a second terminal at the repository root run

```bash
npm ci
npm run dev
```

Open [the demo](http://127.0.0.1:3000/login). Try the parent account `parent@demo.com` with the demo password `demo123`. Explore the timeline, then switch to the provider view to compare roles. The [API guide](backend/README.md) lists the demo accounts.

Run `npm run typecheck` and `npm run build` to check the interface.

## License

Prototype for educational / hackathon use only.
