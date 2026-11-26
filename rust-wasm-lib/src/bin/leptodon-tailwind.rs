fn main() -> std::io::Result<()> {
    let out = std::env::args().nth(1).unwrap_or_else(|| ".tailwind".into());
    std::fs::write(&out, leptodon::include_generated::all())?;
    println!("wrote leptodon sources to {out}");
    Ok(())
}
