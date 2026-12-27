// TODO: connect to the real mailing list. Until then nothing is sent or stored;
// the pause only lets the form show its sending state.
export async function subscribe(email) {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { email };
}
