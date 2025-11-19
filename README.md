# pw_ca_automation
Repository for coordinating and sharing details about the team’s Playwright Learning Plan discussions and progress.


---

# Rule
Create a separate branch for your work, commit your changes there, and then raise a Pull Request for review and merging.
- Note: Do not push any updates directly to the master branch.
We are unable to enforce branch protection rules on this private repository because GitHub requires a Enterprise plan to apply rulesets to private repositories. Therefore, we must follow this process manually to keep the master branch stable.


### Learning Plan
Note: Use TypeScript as language.

<img width="829" height="564" alt="image" src="https://github.com/user-attachments/assets/e8d772a0-6403-4712-b34f-7e47ddbeede2" />


## 📁 Folder Structure Rules

- Create a **separate folder with your name** (e.g., `ankit_kumar/`, `xyz_sharma/`).
- Do **all your practice work** inside your own folder only.
- Do **not modify** or overwrite anyone else’s folder or files.

**Example structure:**
<pre> 
/pw_ca_automation
│
├── ankit_kumar/
│   ├── task1/
│   ├── task2/
│
├── xyz_sharma/
│   ├── task1/
│   ├── task2/
 </pre>

**Steps**
- Create a new folder for the project
</pre>
mkdir pw_ankit
cd pw_ankit
</pre>
- Initialize Node.js project
npm init -y
</pre>
- Install Playwright (and browsers)
</pre>
npm init playwright@latest
</pre>

 ## 🧠 Pull Request (PR) Rules

- Once your task is completed, **create a Pull Request (PR)** to merge into the `master` branch.
- PR title should clearly mention what you completed.  
  _Example:_ `Added Task 2 solution - Ankit Kumar`
- Before creating a PR:
  - Ensure your code is clean and tested.
  - Add comments where needed for better understanding.
  - Do **not merge directly** without review (if review process is enabled).

## 🌿 Branch Naming Rules

- Always create a **new branch** for your work.
- Use **clear, consistent naming conventions**:
  - For new tasks: `feature/<your-name>_<task-name>`  
    _Example:_ `feature/ankit_task1`
  - For bug fixes: `fix/<your-name>_<issue>`  
    _Example:_ `fix/ankit_folder_path`
  - For documentation updates: `docs/<your_name>update-readme`
 
 ## ✅ General Guidelines

- Commit frequently with meaningful messages.
- Follow consistent naming and formatting.
- Be respectful of others’ workspaces and code.



