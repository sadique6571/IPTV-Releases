# IPTV downloads

[Windows Setup](https://github.com/sadique6571/IPTV-Releases/releases/latest) · [All downloads](https://github.com/sadique6571/IPTV-Releases/releases)

Choose the Windows Setup EXE, Linux amd64 DEB or portable archive, or IPTV.apk for Android mobile and TV. Android release tags have four version numbers. Linux tags begin with linux-v.

Windows and Linux downloads have detached SSH signatures. On Windows this does not provide an Authenticode publisher. Verify a package with a trusted copy of release-signers using `ssh-keygen -Y verify -f release-signers -I iptv-desktop -n file -s PACKAGE.sig < PACKAGE` in Bash. Android verifies the app certificate and a separate Ed25519 update signature.

The feeds directory contains signed catalogues and the Android update index. App updates verify package signatures before installation. Signing keys stay outside this repository.
