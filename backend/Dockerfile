FROM python:3.11-slim

# Set the working directory
WORKDIR /

# Copy the current directory contents into the container at /
COPY . /

# Install any needed packages specified in requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Download the recipes db file
RUN curl -o recipes.db http://minios3.trussable.xyz/let-me-cook-ai/recipes.db

EXPOSE 5151

# Run run.py
CMD ["python", "run.py"]