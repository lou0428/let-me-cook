FROM python:3.11-slim

# Set the working directory
WORKDIR /

# Copy the current directory contents into the container at /
COPY . /

# Install curl for downloading files
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

# Install any needed packages specified in requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Download the recipes db file
RUN curl -o recipes.db http://minios3.trussable.xyz/let-me-cook-ai/recipes.db

RUN curl -o let_me_cook_ai.db http://minios3.trussable.xyz/let-me-cook-ai/let_me_cook_ai.db

EXPOSE 5151

# Run run.py
CMD ["python", "run.py"]