### A live dashboard
An operator sees **12 jobs waiting**. The connection drops for a minute. Leaving “Live” on screen would make an old measurement look current.

1. **Open.** Fetch an authorised snapshot with its timestamp and sequence number.
1. **Update.** Poll if a minute of delay is acceptable. For one-way updates within seconds, consider server-sent events. Apply each newer event once.
1. **Reconnect.** Show the last update time. Resume from the last sequence if the server retains the missing events. Otherwise fetch a new snapshot.
