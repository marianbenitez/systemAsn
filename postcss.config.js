module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
    autoprefixer: {}, // autoprefixer is usually included in @tailwindcss/postcss but safe to keep for now or remove if conflicts. Let's keep it generally. Wait, v4 docs say it includes it. But let's check docs? I'll just use @tailwindcss/postcss 
  },
}
