import os
import sys
import ftplib

FTP_HOST = "178.16.136.136"
FTP_PORT = 21
FTP_USER = "u992902515.dodgerblue-guanaco-817335.hostingersite.com"
FTP_PASS = "Amkay@4050"
REMOTE_ROOT = "/public_html"
LOCAL_DIR = os.path.abspath(".output/public")

if not os.path.exists(LOCAL_DIR):
    print(f"Error: Local build folder {LOCAL_DIR} does not exist. Run 'npm run build' first.")
    sys.exit(1)

def ensure_remote_dir(ftp, remote_path):
    dirs = [d for d in remote_path.split("/") if d]
    current = ""
    for d in dirs:
        current += "/" + d
        try:
            ftp.cwd(current)
        except Exception:
            try:
                ftp.mkd(current)
                print(f"Created remote directory: {current}")
            except Exception as e:
                print(f"Warning creating directory {current}: {e}")

def upload_file(ftp, local_filepath, remote_filepath):
    remote_dir = os.path.dirname(remote_filepath).replace("\\", "/")
    ensure_remote_dir(ftp, remote_dir)
    ftp.cwd(remote_dir)
    filename = os.path.basename(remote_filepath)
    with open(local_filepath, "rb") as f:
        print(f"Uploading: {remote_filepath}")
        ftp.storbinary(f"STOR {filename}", f)

def upload_directory(ftp, local_dir, remote_dir):
    for root, dirs, files in os.walk(local_dir):
        rel_path = os.path.relpath(root, local_dir)
        if rel_path == ".":
            target_remote = remote_dir
        else:
            target_remote = remote_dir + "/" + rel_path.replace("\\", "/")
        
        for file in files:
            local_file = os.path.join(root, file)
            remote_file = target_remote + "/" + file
            upload_file(ftp, local_file, remote_file)

def main():
    print("==========================================")
    print("Social Baug — FTP Production Deployer")
    print("==========================================")
    print(f"Connecting to FTP server {FTP_HOST}:{FTP_PORT}...")
    
    try:
        ftp = ftplib.FTP()
        ftp.connect(FTP_HOST, FTP_PORT, timeout=30)
        ftp.login(FTP_USER, FTP_PASS)
        print("Logged in successfully!")

        print(f"\nStarting upload from '{LOCAL_DIR}' to '{REMOTE_ROOT}'...")
        upload_directory(ftp, LOCAL_DIR, REMOTE_ROOT)
        
        ftp.quit()
        print("\n==========================================")
        print("Deployment completed successfully!")
        print("Live Website: http://dodgerblue-guanaco-817335.hostingersite.com")
        print("==========================================")
    except Exception as e:
        print(f"\nFTP Deployment Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
